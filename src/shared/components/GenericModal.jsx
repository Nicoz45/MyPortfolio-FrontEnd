import { useEffect, useId } from 'react'
import { createPortal } from 'react-dom'

const GenericModal = ({ title, children, role = "dialog", onClose }) => {
    const titleId = useId()

    useEffect(() => {
        if (!onClose) return

        const handleKeyDown = (e) => {
            if (e.key === "Escape") {
                onClose()
            }
        }
        document.addEventListener("keydown", handleKeyDown)

        return () => {
            document.removeEventListener("keydown", handleKeyDown)
        }

    }, [onClose])

    useEffect(() => {
        const originalOverflow = document.body.style.overflow
        document.body.style.overflow = "hidden"

        return () => {
            document.body.style.overflow = originalOverflow
        }
    }, [])

    const handleBackdropClick = (e) => {
        if (e.target === e.currentTarget && onClose) {
            onClose()
        }
    }

    return createPortal(
        <div className='modal-backdrop' onClick={handleBackdropClick}>
            <div
                role={role}
                aria-modal="true"
                aria-labelledby={title ? titleId : undefined}
                className='modal-content'
            >
                <header className='modal-header'>
                    {title && (
                        <h2 id={titleId}>
                            {title}
                        </h2>
                    )}
                    {onClose && (
                        <button
                            className='close-modal-button'
                            type='button'
                            aria-label='Close'
                            onClick={onClose}
                        >
                            X
                        </button>
                    )}
                </header>
                <div className='modal-body'>
                    {children}
                </div>
            </div>
        </div>,
        document.body
    )
}

export default GenericModal