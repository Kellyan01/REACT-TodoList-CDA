function Form({onSubmit}){
    function handleChange(event){
        console.log(event.target.value)
    }

    return <form onSubmit={onSubmit}>
        <input type="text" placeholder="La Todo" onChange={event => handleChange(event)}/>
        <input type="text" placeholder="La Date" onChange={event => handleChange(event)}/>
        <input type="submit" />
    </form>
}

export default Form