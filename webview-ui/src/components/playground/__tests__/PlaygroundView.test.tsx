
import { render } from '@testing-library/react';
import { vi, describe, it, expect } from 'vitest'; // Import vi from vitest
import PlaygroundView from '../../playground/PlaygroundView';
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
    VSCodeTextField: ({ value, onInput, type, min, max }: any) => <input type={type} value={value} onChange={onInput} min={min} max={max} />,
}));

describe('PlaygroundView', () => {
    it('renders correctly', () => {
        const apiConfiguration = {
            puterApiKey: 'test-key',
        };
        const onDone = vi.fn();

        const { getByText } = render(
            <ExtensionStateContext.Provider value={{ apiConfiguration } as any}>
                <PlaygroundView onDone={onDone} />
            </ExtensionStateContext.Provider>
        );

        expect(getByText('Puter AI Playground')).toBeInTheDocument();
        expect(getByText('Text-to-Speech')).toBeInTheDocument();
    });
});
