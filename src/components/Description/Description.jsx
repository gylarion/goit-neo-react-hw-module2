const Description = ({ title = "Sip Happens Café", text = "Please leave your feedback about our service by selecting one of the options below." }) => {
    return (
        <div>
            <h1>{title}</h1>
            <p>{text}</p>
        </div>
    )
}
export default Description