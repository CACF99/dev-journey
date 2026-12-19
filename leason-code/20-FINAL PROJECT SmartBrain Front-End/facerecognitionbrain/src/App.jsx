import { Component } from "react";
import {API_URL} from './config'
import Navigation from "./components/Navigation/Navigation";
import Logo from "./components/Logo/Logo";  
import Rank from "./components/Rank/Rank";
import FaceRecognition from "./components/FaceRecognition/FaceRecognition";
import ImageLinkForm from "./components/ImageLinkForm/ImageLinkForm";
import "./App.css";
import ParticlesBg from "particles-bg";
import { pipeline } from "@huggingface/transformers";
import Signin from "./components/Signin/Signin";
import Register from "./components/Register/Register";

const initialState = {
  
      input: "",
      imageUrl: "",
      box: {},
      route: "signin",
      isSignedIn: false,
      user:{
            id: "",
            name: "",
            email: "",
            entries: 0,
            joined: ""
      }
}
class App extends Component {
  constructor() {
    super();
    this.state = initialState;
  }
  loadUser =(data)=>{
    this.setState({user:{
            id:data.id,
            name: data.name,
            email: data.email,
            entries: data.entries,
            joined: data.joined,
    }})
  }
  calculateFaceLocation = (data) => {
    const faceBox = data[0].box;
    const image = document.getElementById("inputimage");
    const width = Number(image.width);
    const height = Number(image.height);

    return {
      leftCol: faceBox.xmin * (width / image.naturalWidth),
      topRow: faceBox.ymin * (height / image.naturalHeight),
      rightCol: width - faceBox.xmax * (width / image.naturalWidth),
      bottomRow: height - faceBox.ymax * (height / image.naturalHeight),
    };
  };
  displayFaceBox = (box) => {
    this.setState({ box: box });
  };

  onInputChange = (event) => {
    this.setState({ input: event.target.value });
  };

  onButtonSubmit = async () => {
    try {
      this.setState({ imageUrl: this.state.input, box: {} });
      const detector = await pipeline(
        "object-detection",
        "Xenova/detr-resnet-50",
      );
      const output = await detector(this.state.input);
      if (output.length > 0) {
        fetch(`${API_URL}/image`,{
      method:'put',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({
        id:this.state.user.id
      })
    }).then(Response=>Response.json())
    .then(count=>{
      this.setState(Object.assign(this.state.user,{entries:count}))
    })
        this.displayFaceBox(this.calculateFaceLocation(output));
      }
      // console.log(output); this will find the box prems
    } catch (error) {
      console.log(error);
    }
  }
  onRouteChange=(route)=>{
    if (route==='signout'){
      this.setState(initialState)
      
    }else if (route==='home') {
  this.setState({isSignedIn:true}) 

    }
   this.setState({route:route})
  }
  render() {
     const {isSignedIn,route,imageUrl,box} = this.state;
    return (
      <div className="App">
        <ParticlesBg type="cobweb" color="#fdfdfd" bg={true} />
        <Navigation onRouteChange={this.onRouteChange} isSignedIn={isSignedIn} />
        
        { route==="home"
         ? 
         <>
        <Logo />
        <Rank  name={this.state.user.name} entries={this.state.user.entries} />
        <ImageLinkForm
          onInputChange={this.onInputChange}
          onButtonSubmit={this.onButtonSubmit}
        />
        <FaceRecognition imageUrl={imageUrl} box={box} />
        </>
        
        :(this.state.route==="signin" ?
        <Signin loadUser={this.loadUser} onRouteChange={this.onRouteChange}/> 
        :
        <Register onRouteChange={this.onRouteChange} loadUser={this.loadUser}/>
        )
        }
        
      </div>
    );
  }}


export default App;
