
import { render } from '@testing-library/react';
import { vi, describe, it, expect } from 'vitest'; // Import vi from vitest
import { PuterProvider } from '../PuterProvider';
import { ExtensionStateContext } from '@/context/ExtensionStateContext';

// Mock VS Code components
vi.mock('@vscode/webview-ui-toolkit/react', () => ({
    VSCodeButton: ({ children, onClick, disabled }: any) => <button onClick={onClick} disabled={disabled}>{children}</button>,
    VSCodeDivider: () => <hr />,
    VSCodeDropdown: ({ children, value, onInput }: any) => <select value={value} onChange={onInput}>{children}</select>,
    VSCodeOption: ({ children, value }: any) => <option value={value}>{children}</option>,
    VSCodePanels: ({ children }: any) => <div>{children}</div>,
    VSCodePanelTab: ({ children }: any) => <div>{children}</div>,
    VSCodePanelView: ({ children }: any) => <div>{children}</div>,
    VSCodeTextArea: ({ value, onInput, placeholder }: any) => <textarea value={value} onChange={onInput} placeholder={placeholder} />,
    VSCodeTextField: ({ children, value, onInput, type, min, max }: any) => <div>{children}<input type={type} value={value} onChange={onInput} min={min} max={max} /></div>,
}));

// Mock ModelPicker
vi.mock('../../common/ModelPicker', () => ({
    default: () => <div>ModelPicker</div>
}));

describe('PuterProvider', () => {
    it('renders API key input and model picker', () => {
        const setApiConfiguration = vi.fn();
        const apiConfiguration = {
            puterApiKey: 'test-key',
            planModePuterModelId: 'gpt-4o',
        };

        const { getByText, getByPlaceholderText } = render(
            <ExtensionStateContext.Provider value={{ apiConfiguration, setApiConfiguration } as any}>
                <PuterProvider showModelOptions={true} currentMode="plan" />
            </ExtensionStateContext.Provider>
        );

        expect(getByText('Puter API Key')).toBeInTheDocument();
        expect(getByPlaceholderText('Enter Puter API Key')).toBeInTheDocument();
    });
});
