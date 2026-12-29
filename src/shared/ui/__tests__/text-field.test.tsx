import { fireEvent, render, screen } from '@testing-library/react-native';
import { createRef, type ComponentRef } from 'react';
import { AccessibilityInfo, type TextInput } from 'react-native';

import { TextField } from '../text-field';

const announce = jest
  .spyOn(AccessibilityInfo, 'announceForAccessibility')
  .mockImplementation(() => undefined);

beforeEach(() => {
  announce.mockClear();
});

describe('TextField', () => {
  it('labels the input and reports changes', async () => {
    const onChangeText = jest.fn();
    await render(<TextField label="Email" onChangeText={onChangeText} />);
    await fireEvent.changeText(screen.getByLabelText('Email'), 'a@b.co');
    expect(onChangeText).toHaveBeenCalledWith('a@b.co');
    expect(screen.queryByRole('alert')).toBeNull();
    expect(announce).not.toHaveBeenCalled();
  });

  it('announces the error once, when it appears or changes', async () => {
    await render(<TextField label="Email" />);
    await screen.rerender(<TextField label="Email" error="Required" />);
    expect(screen.getByRole('alert')).toHaveTextContent('Required');
    expect(announce).toHaveBeenCalledWith('Required');

    await screen.rerender(<TextField label="Email" error="Required" value="a" />);
    expect(announce).toHaveBeenCalledTimes(1);

    await screen.rerender(<TextField label="Email" error="Invalid" value="a" />);
    expect(announce).toHaveBeenLastCalledWith('Invalid');
  });

  it('reads the error when the invalid input is focused', async () => {
    await render(<TextField label="Email" error="Required" accessibilityHint="Work email" />);
    const input = screen.getByLabelText('Email');
    expect(input.props.accessibilityHint).toBe('Required');

    await screen.rerender(<TextField label="Email" accessibilityHint="Work email" />);
    expect(screen.getByLabelText('Email').props.accessibilityHint).toBe('Work email');
  });

  it('forwards the ref to the input', async () => {
    const ref = createRef<ComponentRef<typeof TextInput>>();
    await render(<TextField label="Email" ref={ref} />);
    expect(ref.current?.focus).toEqual(expect.any(Function));
  });
});
