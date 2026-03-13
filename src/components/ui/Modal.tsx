/**
 * Modal — thin wrapper around the shadcn Drawer for bottom-sheet UX.
 * Existing components import this; new code should import from ./drawer directly.
 */
import { X } from "lucide-react";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerClose,
  DrawerBody,
} from "./drawer";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  fullHeight?: boolean;
}

export function Modal({ open, onClose, title, children }: ModalProps) {
  return (
    <Drawer open={open} onOpenChange={(o) => !o && onClose()}>
      <DrawerContent>
        {title && (
          <DrawerHeader>
            <DrawerTitle>{title}</DrawerTitle>
            <DrawerClose asChild>
              <button
                onClick={onClose}
                className="ml-auto p-2 rounded-xl hover:bg-accent text-muted-foreground transition-colors"
              >
                <X size={20} />
              </button>
            </DrawerClose>
          </DrawerHeader>
        )}
        <DrawerBody>{children}</DrawerBody>
      </DrawerContent>
    </Drawer>
  );
}
