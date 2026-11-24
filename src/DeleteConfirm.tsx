
import React, { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';

type Props = {
  onConfirm: () => void;
  onCancel: () => void;
};

export default function DeleteConfirm({
  onConfirm,
  onCancel
}: Props) {
  const { i18n } = useTranslation();
  const fa = i18n.language === 'fa';
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={ref}
      className="nexa-confirm-dialog"
      dir={fa ? 'rtl' : 'ltr'}
      aria-labelledby="confirm-title"
      aria-describedby="confirm-description"
      onCancel={(e) => {
        e.preventDefault();
        onCancel();
      }}
      onClick={e => {
        if (e.target === e.currentTarget) {
          const r = e.currentTarget.getBoundingClientRect();
          if (
            e.clientX < r.left ||
            e.clientX > r.right ||
            e.clientY < r.top ||
            e.clientY > r.bottom
          ) onCancel();
        }
      }}
    >
      <div className="nexa-warning-icon">
        <svg viewBox="0 0 80 80" fill="none">
          <circle cx="40" cy="40" r="36"
            stroke="currentColor" strokeWidth="3.5" />
          <path d="M40 17V51"
            stroke="currentColor"
            strokeWidth="4.5"
            strokeLinecap="round" />
          <circle cx="40" cy="61" r="3"
            fill="currentColor" />
        </svg>
      </div>

      <h2 id="confirm-title">
        {fa ? 'هشدار' : 'Warning'}
      </h2>

      <p id="confirm-description">
        {fa
          ? 'آیا شما از حذف این مورد مطمئن هستید؟'
          : 'Are you sure you want to delete this item?'}
      </p>

      <div className="nexa-confirm-actions">
        <button
          type="button"
          autoFocus
          className="nexa-cancel-btn"
          onClick={onCancel}
        >
          {fa ? 'انصراف' : 'Cancel'}
        </button>

        <button
          type="button"
          className="nexa-delete-btn"
          onClick={onConfirm}
        >
          {fa ? 'حذف' : 'Delete'}
        </button>
      </div>
    </dialog>
  );
}
