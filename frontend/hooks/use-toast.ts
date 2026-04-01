import { toast as sonnerToast } from "sonner";

type ToastProps = {
  title?: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
};

export function useToast() {
  const toast = ({ title, description, action }: ToastProps) => {
    return sonnerToast(title || "", {
      description,
      action: action
        ? {
            label: action.label,
            onClick: action.onClick,
          }
        : undefined,
    });
  };

  const success = (message: string) => sonnerToast.success(message);
  const error = (message: string) => sonnerToast.error(message);
  const loading = (message: string) => sonnerToast.loading(message);

  return {
    toast,
    success,
    error,
    loading,
    dismiss: sonnerToast.dismiss,
  };
}
