const Message = ({ owner, messages }) => {
    return (
        <main className="container message">
            <div className="message__text">
                {messages.map((msg) => (
                    owner === msg.sender ? (
                        <>
                            <div className="message__text-wrapper">
                                <div className="message__text-left">
                                    {msg.image && <img src={msg.image} alt="sent image" />}
                                    <p>{msg.text}</p>
                                </div>
                                <span>{msg.time}</span>
                            </div>
                        </>
                    ) : (
                        <>
                            <div className="message__text-wrapper">
                                <span>{msg.time}</span>
                                <div className="message__text-right">{msg.image && <img src={msg.image} alt="sent image" />}
                                    <p>{msg.text}</p></div>
                            </div>
                        </>
                    )
                ))}
            </div>
        </main>
    )
}

export default Message