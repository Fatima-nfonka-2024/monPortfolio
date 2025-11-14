import { mount } from '@vue/test-utils';
import SubmitButton from '@/components/SubmitButton.vue'; // Adjust the path as necessary
import {describe, it, expect} from "vitest";

describe('Button.vue', () => {
    it('renders the button with the correct label', () => {
        const label = 'Click Me';
        const wrapper = mount(SubmitButton, {
            props: { label }
        });

        expect(wrapper.text()).toContain(label);
    });

    it('emits a click event when clicked', async () => {
        const wrapper = mount(SubmitButton);

        await wrapper.trigger('click');

        expect(wrapper.emitted()).toHaveProperty('click');
    });

    it('sets the button type correctly', () => {
        const wrapper = mount(SubmitButton, {
            props: { type: 'submit' }
        });

        expect(wrapper.find('button').attributes('type')).toBe('submit');
    });
});