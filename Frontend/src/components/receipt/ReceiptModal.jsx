export default function ReceiptModal({ t, receipt, close }) {
  return (
    <div className="modal-backdrop" onClick={close}>
      <div className="receipt-modal" onClick={(event) => event.stopPropagation()}>
        <div>
          <h3>{t.receiptModal}</h3>
          <button onClick={close}>×</button>
        </div>
        <img src={receipt.url} alt={t.receiptModal} />
        <a className="outline-button" href={receipt.url} download={receipt.name}>
          {t.receipt} ↓
        </a>
      </div>
    </div>
  )
}
