import { useCallback, useEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';

export interface UseNativeDialogOptions {
  lightDismiss?: boolean;
  onClose?: (returnValue: string) => void;
}

export interface UseNativeDialogReturn {
  dialogRef: RefObject<HTMLDialogElement | null>;
  isOpen: boolean;
  open: () => void;
  close: (returnValue?: string) => void;
  toggle: () => void;
}

/**
 * Hook para gerir elementos <dialog> nativos com showModal(), closedby="any"
 * e fallback de light-dismiss seguro para browsers sem suporte nativo.
 */
export function useNativeDialog(options: UseNativeDialogOptions = {}): UseNativeDialogReturn {
  const { lightDismiss = true, onClose } = options;
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const [isOpen, setIsOpen] = useState(false);

  const open = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) {
      dialog.showModal();
      setIsOpen(true);
    }
  }, []);

  const close = useCallback((returnValue?: string) => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (dialog.open) {
      dialog.close(returnValue);
    }
  }, []);

  const toggle = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (dialog.open) {
      dialog.close();
    } else {
      dialog.showModal();
      setIsOpen(true);
    }
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      const value = dialog.returnValue;
      dialog.returnValue = '';
      setIsOpen(false);
      onCloseRef.current?.(value);
    };

    dialog.addEventListener('close', handleClose);

    // Fallback para browsers sem suporte a <dialog closedby="any">
    let removeFallback: (() => void) | undefined;
    if (lightDismiss && !('closedBy' in HTMLDialogElement.prototype)) {
      let pressedOutside = false;

      const isOutside = (event: PointerEvent) => {
        const rect = dialog.getBoundingClientRect();
        return (
          event.clientX < rect.left ||
          event.clientX > rect.right ||
          event.clientY < rect.top ||
          event.clientY > rect.bottom
        );
      };

      const handlePointerDown = (event: PointerEvent) => {
        pressedOutside = isOutside(event);
      };

      const handlePointerUp = (event: PointerEvent) => {
        if (pressedOutside && isOutside(event) && dialog.open) {
          dialog.close();
        }
        pressedOutside = false;
      };

      dialog.addEventListener('pointerdown', handlePointerDown);
      dialog.addEventListener('pointerup', handlePointerUp);

      removeFallback = () => {
        dialog.removeEventListener('pointerdown', handlePointerDown);
        dialog.removeEventListener('pointerup', handlePointerUp);
      };
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
      removeFallback?.();
    };
  }, [lightDismiss]);

  return {
    dialogRef,
    isOpen,
    open,
    close,
    toggle,
  };
}
