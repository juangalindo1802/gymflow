import Button from '../ui/Button'
import Modal from '../ui/Modal'

function ConfirmModal({
  title,
  description,
  confirmLabel = 'Confirmar',
  onClose,
  onConfirm,
  loading,
}) {
  return (
    <Modal title={title} description={description} onClose={onClose}>
      <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
        <Button variant="secondary" onClick={onClose}>
          Cancelar
        </Button>
        <Button variant="accent" onClick={onConfirm} disabled={loading}>
          {loading ? 'Procesando...' : confirmLabel}
        </Button>
      </div>
    </Modal>
  )
}

export default ConfirmModal
