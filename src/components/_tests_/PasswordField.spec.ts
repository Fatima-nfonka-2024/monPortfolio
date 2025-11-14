import { mount } from '@vue/test-utils';
import PasswordField from '@/components/PasswordField.vue';
import {describe, it, expect} from "vitest";

describe("PasswordField.vue", () => {
    it("renders input field with the correct placeholder", () => {
        const wrapper = mount(PasswordField, {
            props: {
                modelValue: ''
            }
        });
        expect(wrapper.find('[data-test="password-input"]').attributes('placeholder')).toBe('enterPassword');
    });

    it("updates modelValue when input changes", async () => {
        const wrapper = mount(PasswordField, {
            props: {
                modelValue: ''
            }
        });

        const input = wrapper.find('[data-test="password-input"]');
        await input.setValue('newPassword');

        expect(wrapper.emitted()['update:modelValue'][0]).toEqual(['newPassword']);
    });

    it("renders input with the correct initial value", () => {
        const initialValue = 'initialPassword';
        const wrapper = mount(PasswordField, {
            props: {
                modelValue: initialValue
            }
        });

        expect(wrapper.find('[data-test="password-input"]').element).toBe(initialValue);
    });
});
