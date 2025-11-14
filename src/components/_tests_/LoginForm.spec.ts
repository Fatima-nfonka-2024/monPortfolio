import { describe, it, expect, vi, beforeEach } from 'vitest';
import { mount } from '@vue/test-utils';
import LoginForm from '@/components/LoginForm.vue'; // Vérifie le bon chemin
import { useRouter } from 'vue-router';

vi.mock('vue-router', () => ({
    useRouter: vi.fn(),
}));

describe('LoginForm.vue', () => {
    let mockRouter;

    beforeEach(() => {
        mockRouter = {
            push: vi.fn(),
        };
        (useRouter as unknown as jest.Mock).mockReturnValue(mockRouter);
    });

    it('should call router.push on successful form submission', async () => {
        const wrapper = mount(LoginForm, {
            global: {
                mocks: {
                    $t: (msg: string) => msg,
                },
            },
        });

        await wrapper.find('[data-test="email-input"]').setValue('test@example.com');
        await wrapper.find('[data-test="password-input"]').setValue('Password123!');
        await wrapper.find('form').trigger('submit.prevent');

        expect(mockRouter.push).toHaveBeenCalledWith('/SuccessPage');
    });
});
