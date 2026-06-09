import Header from "./Header"
import InputSection from "./InputSection"
import Message from "./Message"

const Chat = ({name, avatar, messages, handleSend }) => {
  return (
    <div className="chat">
    <Header name={name} avatar={avatar} />
    <Message owner={name} messages={messages} />
    <InputSection handleSend ={handleSend } name={name}/>
    </div>
  )
}

export default Chat