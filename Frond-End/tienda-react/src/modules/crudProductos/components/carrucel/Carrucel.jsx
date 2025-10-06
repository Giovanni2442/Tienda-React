import React from "react"
import RequestService from "../../../services/RequestService";
import { useState,useEffect,useRef } from "react";
import '../../styles/index/carrucel/carrucel.css'
import '../../styles/index/carrucel/carrucelMedia.css'
import { useSwipeable } from "react-swipeable";

const BtnCarru = ({
  children,
  right,
  handle
}) => {
  return(
    <div
      onClick={()=> handle()}
      className="btnCarru"
      style={{
        right: `${right}px`
      }}
    >{children}</div>
  )
}

export function Carrucel({
  imgs,
  nextImg,
  previousImg,
  index,
  colorImgs,
  typeScrool
}){

  const [b1,setB1] = useState();
  const refe = useRef();

  useEffect(() => {  
    SlctImg(index);
  },[index,colorImgs]);

  /* -- TRAER PRODUCTOS PARA ELIMINAR ESTE USEEFFECT -- */
  useEffect(() => {

    /*
    //console.log(window.innerWidth);
    let ventanaTam = () => {
      window.innerWidth <= 700
        ? setB1(true)
        : setB1(false)
    }

    function handleResize() {
      window.innerWidth <= 700
        ? setB1(true)
        : setB1(false)

    }

    ventanaTam();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
    */
  },[])

  const selectImge = () => {
    return colorImgs !== ''
      ? colorImgs
      : Object.keys(imgs.color)[0]
  }
  
  const scrollToImage = (direction) => {  
    let imgLength = Object.keys(imgs.color[`${selectImge()}`].imagenes).length - 1;
    if(direction === 'nextImg'){
      nextImg(imgLength);
      return;
    }
    //BUTTON BACK IMAGE
    previousImg(imgLength);
    return;
  }
  
  /* -- MANEJADOR SLIDER ---*/
  const handlers = useSwipeable({    
    onSwipedLeft: () => {
      nextImg(Object.keys(imgs.color[`${selectImge()}`].imagenes).length - 1)      
    },
    onSwipedRight: () => previousImg(Object.keys(imgs.color[`${selectImge()}`].imagenes).length - 1),       
    trackMouse: true, // esto activa también el soporte para touchpad o mouse 
    preventDefaultTouchmoveEvent: true,
  });


  /* --- MANEJADOR TouchPad --- */
  const handleWheel = (e) => {   
    /*
    let imgLength = Object.keys(imgs.color[`${selectImge()}`].imagenes).length - 1;
    if(e.deltaX > 0){
      nextImg(imgLength);
      return;
    }

    if(e.deltaX < 0 ){
      previousImg(imgLength);
      return;
    }*/
  }
    
  const SlctImg = () => {
    let imgsCnt = refe.current.querySelectorAll("img")[index];
    
    if (imgsCnt) {
      imgsCnt.scrollIntoView({
        behavior: "smooth"
      })
    }
  } 
    
  return(
    <div className="Cnt-Slider-main"
      {...handlers}
      //onWheel={(e) => handleWheel(e)}
      style={{
        width: '100%',
        height: '100%',
        margin: '0px'
      }}
    >
      
      <div className="Cnt-Slider">        
        {
          //b1 !== true && (
            <>
              <BtnCarru handle={() => scrollToImage('backImg')}>&#11164;</BtnCarru>
              <BtnCarru handle={() => scrollToImage('nextImg')} right={0}>&#11166;</BtnCarru> 
            </>             
          //) 
          
        }
        
          <div
            ref={refe}
            className="Cnt-imgs"
            style={{
              whiteSpace : typeScrool
            }}
          >
            {              
              Object.keys(imgs).length !== 0 && (
                Object.entries(imgs.color[`${selectImge()}`].imagenes).map(([key,value]) => (
                  <img
                    key={key}
                    style={{
                      width: '100%',
                      height: '100%'
                    }}
                    
                    src={value}
                    width={600}
                    height={300}
                  />
                ))
              )
            /**/}
          </div>
          
      </div>
    </div>
  )
}