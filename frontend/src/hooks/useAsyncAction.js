import { useRef, useState } from "react";

export function useAsyncAction() {

    const pending = useRef(false);

    const [isSubmitting, setIsSubmitting] =
        useState(false);

    const [actionError, setActionError] =
        useState("");

    const execute = async (action) => {

        if (pending.current) return;

        pending.current = true;

        setIsSubmitting(true);

        setActionError("");

        try {

            return await action();

        } catch (error) {

            setActionError(
                error.message ||
                "İşlem gerçekleştirilemedi."
            );

        } finally {

            pending.current = false;

            setIsSubmitting(false);
        }
    };

    return {
        isSubmitting,
        actionError,
        execute
    };
}