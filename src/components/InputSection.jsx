import { useState } from "react"

const InputSection = ({ handleSend, name }) => {
  const [message, setMessage] = useState('')
  const [isopen, setIsOpen] = useState(false)
  const [url, setUrl] = useState('')
  const [comment, setComment] = useState('')
  return (
    <footer className="container input">
      <div className="input__wrapper">
        <input
          onChange={(e) => setMessage(e.target.value)}
          value={message}
          type="text"
          placeholder="Написать сообщение..." />
        {message.trim()
          ? <img onClick={() => {
            handleSend(message, name)
            setMessage('')
          }}
            src="./public/send.svg" alt="send" />
          : <img onClick={() => setIsOpen(true)} src="./public/photo.svg" alt="camera" />
        }
        {isopen && (
          <>
            <div className="overlay" onClick={() => setIsOpen(false)} />
            <div className="input__block">
              <h2 className="input__block-title">Отправить картинку</h2>
              <input type="text" className="input__block-info" placeholder="URL"
                value={url} onChange={(e) => setUrl(e.target.value)} />
              <input type="text" className="input__block-info" placeholder="Комментарий"
                value={comment} onChange={(e) => setComment(e.target.value)} />
              <div className="input__block-btns">
                <button onClick={() => setIsOpen(false)} className="input__block-can">Cancel </button>
                <button onClick={() => {
                  handleSend(comment, name, url)
                  setIsOpen(false)
                  setUrl('')
                  setComment('')
                }} className="input__block-sen">Send</button>
              </div>
            </div>
          </>
        )}
      </div>
    </footer>
  )
}

export default InputSection