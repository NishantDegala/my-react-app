function Home(){
    const mystyle={
            color:'red',
            background:'blue',
            border:'3px solid green',
            padding :"20px"
        }
    return(
        
        <div>
            <p style={{color: 'red', border:"3px solid green"}}>Hello there</p><br></br>
            <p style={mystyle}> This is new one</p>
        </div>
    );
}

export default Home;