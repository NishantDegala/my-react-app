import { useState } from "react";
//UseState How to use
function StateChange(props){  
    const [car,setCar]=useState({
        carName:"Ford",
        model:"Mustang",
        year:"2011",
        color:"Black"
    });

    const update=()=>{
        setCar(x=>
        {
            return {...x,carName:"Porsche",model:"Porsche 911",year:"1963",color:"Yellow"}
        }
        )
    }

    const [movie,SetMovie]=useState({
        movieName:"Coolie",
        hero:"Rajinikanth",
        year:"2025",
        director:"Lokesh Kanagaraj",
        producer:"Kalanithi Maran"
    });

    const movieUpdate=()=>{
        SetMovie(y=>{
            return {...y,movieName:"War 2",hero:"Hrithik Roshan",year:"2025",director:"Ayan Mukerj",producer:"Aditya Chopra"}
        })
    }

    return(
        <div>
            <u><h1>This is details on {props.car}</h1></u>
            <h1>The Brand of the Car is {car.carName}</h1>
            <p>This model was created by {car.model}</p>
            <p>It was released in the year {car.year}</p>
            <p>The people favorite color in the car was {car.color}</p>
            <button onClick={update}>ClickMe</button><br />

           <u><h1>This is details on {props.movie}</h1></u>
            <h1>The Name of the Movie is {movie.movieName}</h1>
            <p>The Hero of this film is {movie.hero}</p>
            <p>The year its is released is {movie.year}</p>
            <p>It is directed by {movie.director} and produced by {movie.producer}</p>
            <button onClick={movieUpdate}>Click me</button>

        </div>
    );

}

export default StateChange;