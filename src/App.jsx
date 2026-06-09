import { useState } from "react"
import Chat from "./components/Chat"

const App = () => {


  const [messages, setMessages] = useState([
  { text: "Привет. Как дела? Где ты изучаешь программирование?", sender: "Александр", time: "12:21" },
  { text: "Привет. Нормально. Как у тебя дела? Я учусь в учебном центре PROWEB", sender: "Евгений", time: "12:41" }
])

const handleSend = (text, sender, image = null) => {
    setMessages([...messages, { 
        text, 
        sender, 
        image,
        time: "13:00" 
    }])
}


  return (
    <div className="app">
      <Chat name="Александр" avatar="Alex.svg" handleSend={handleSend} messages={messages} />
      <Chat name="Евгений" avatar="Evgeniy.svg" handleSend={handleSend} messages={messages} />
    </div>
  )
}

export default App