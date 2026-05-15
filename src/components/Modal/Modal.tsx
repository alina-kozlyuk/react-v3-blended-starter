import { createPortal } from "react-dom";
import styled from "./Modal.module.css";
import type React from "react";
import { useEffect } from "react";

interface ModalProps{
  onClose: () => void;
  children: React.ReactNode;
}

export default function Modal({ onClose, children }: ModalProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    }
  }, [onClose]);

  const handleBackdropClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (event.currentTarget === event.target) {
      onClose()
    }
  }

  return createPortal(
    <div className={styled.backdrop}
      role="dialog"
      aria-modal="true"
    onClick={handleBackdropClick}>
      <div className={styled.modal}>
        <button
          className={styled.closeButton}
          onClick={onClose}
          aria-label="Close modal">
          &times;
        </button>
        {children}
      </div>
    </div>,
    document.body
  );
}
