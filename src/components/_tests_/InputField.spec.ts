import { mount } from '@vue/test-utils';
import InputField from '@/components/InputField.vue';
import {describe, it, expect} from "vitest";

describe('InputField.vue', () => {
    it('renders an input field with the correct placeholder', () => {
        const wrapper = mount(InputField, {
            props: {
                modelValue: '',
            },
        });

        const input = wrapper.find('input');
        expect(input.exists()).toBe(true);
        expect(input.attributes('placeholder')).toBe('Email or phone number');
    });

    it('binds the modelValue prop correctly', async () => {
        const wrapper = mount(InputField, {
            props: {
                modelValue: 'test@example.com',
            },
        });

        const input = wrapper.find('input');
        expect(input.element.value).toBe('test@example.com');
    });

    it('emits update:modelValue event when input changes', async () => {
        const wrapper = mount(InputField, {
            props: {
                modelValue: '',
            },
        });

        const input = wrapper.find('input');
        await input.setValue('new@example.com');

        expect(wrapper.emitted()['update:modelValue']).toBeTruthy();
        expect(wrapper.emitted()['update:modelValue']![0]).toEqual(['new@example.com']);
    });

    it('applies the correct id to the input', () => {
        const wrapper = mount(InputField, {
            props: {
                modelValue: '',
                id: 'custom-id',
            },
        });

        const input = wrapper.find('input');
        expect(input.attributes('id')).toBe('custom-id');
    });
});
