import t from"https://cdn.skypack.dev/gsap@3.12.0";import b from"https://cdn.skypack.dev/gsap@3.13.0/Draggable";t.registerPlugin(b);class x extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"})}connectedCallback(){this.shadowRoot.innerHTML=`
      <style>
        :host {
          display: block;
          width: 100vw;
          height: 100vh;
          font-family: Roboto, sans-serif;
          background: #e2e0e0;
        }
        .main {
          display: flex;
          position: relative;
          flex-direction: column;
          width: 100%;
          height: 100%;
          overflow: hidden;
          align-items: center;
          justify-content: center;
        }
        .inset {
          display: inline-block;
          position: relative;
          padding: 23px;
          background: linear-gradient(white, #dcd3ca);
          border-radius: 15px;
          box-shadow:
            inset 0 -8px 4px -4px #b1aaa1,
            0 7px 10px rgb(0 0 0 / 7%),
            0 14px 10px rgb(0 0 0 / 7%),
            0 20px 10px rgb(0 0 0 / 7%),
            0 27px 10px rgb(0 0 0 / 7%),
            0 34px 10px rgb(0 0 0 / 7%),
            0 2px 3px 1px rgb(0 0 0 / 50%);
        }
        .wrapper {
          position: relative;
          background: linear-gradient(black 13%, #403c3a, black 75%, #110c14, black 85%);
          border-radius: 8px;
          box-shadow: inset 0 0 10px 2px black;
        }
        .dial {
          position: relative;
          overflow: hidden;
          width: 50px;
          min-height: 100px;
          margin: 0 3px;
          border-radius: 8px;
          background: linear-gradient(
            #000000 0%, #000006 3%, #08000d 4%, #292527 7%, #55514c 9%,
            #847f76 11%, #979289 12%, #bab3a9 15%, #d9cfc6 17%, #f4eae1 19%,
            #fff4ec 20%, #fffffc 22%, #ffffff 24%, #fffffe 33%, #fffdf5 35%,
            #fef3eb 37%, #d4ccc2 45%, #ada69d 54%, #726d66 65%, #595550 71%,
            #4f4b47 74%, #4b4743 76%, #4b4743 79%, #4f4b47 80%, #6a665f 84%,
            #6d6861 85%, #6a665f 88%, #65605a 89%, #54504b 91%, #0d0711 98%,
            #02000a 99%, #000004 100%
          );
          box-shadow: 0 4px 10px rgb(0 0 0 / 20%),
                      0 8px 10px rgb(0 0 0 / 20%),
                      0 13px 10px rgb(0 0 0 / 20%);
        }
        .cell {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          font-size: 26px;
          font-weight: 500;
          color: #827d74;
          text-shadow: 0 1px 0 rgb(255 255 255 / 50%),
                       0 -1px 0 rgb(0 0 0 / 50%),
                       0 -2px 0 rgb(255 255 255 / 10%);
          user-select: none;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .shadow {
          pointer-events: none;
          position: absolute;
          top: 0; right: 0; bottom: 0; left: 0;
          border-radius: 8px;
          background: linear-gradient(black 5%, transparent 40%, transparent 60%, black 100%);
        }
      </style>
      <div class="main">
        <div class="inset">
          <div class="wrapper">
            <div id="dial" class="dial"></div>
            <div class="shadow"></div>
          </div>
        </div>
      </div>
    `,this.initDial()}initDial(){const o=this.shadowRoot.getElementById("dial");[4,3,2,1,0,9,8,7,6,5].forEach(e=>{const i=document.createElement("div");i.classList.add("cell"),i.innerHTML=`<div class="cell-content">${e}</div>`,o.appendChild(i)});const s=o.querySelectorAll(".cell"),f=document.createElement("div"),a=22,g=70,d=s.length,r=1/d,n=a*d,l=t.utils.wrap(0,1),c=t.timeline({paused:!0});t.set(o,{perspective:900,height:a*3}),s.forEach((e,i)=>{t.set(e,{height:a,scale:.9,translateZ:1,rotationX:g,y:-22});const h=t.timeline({repeat:1,id:`cellAnimation${i}`}).to(e,{y:`+=${n}`,duration:1},0).to(e,{rotationX:-70,duration:3*r},r/2).to(e,{color:"#878787",scale:1,translateZ:100,repeat:1,yoyo:!0,duration:2*r},0);c.add(h,i*-r)});const p=t.timeline({repeat:-1,paused:!0,id:"animation"}).add(c.tweenFromTo(1,2)).progress(1).progress(0);b.create(f,{trigger:o,type:"y",throwProps:!0,onDrag(){p.progress(l(this.y/n))},onThrowUpdate(){p.progress(l(this.y/n))},snap:{y:e=>Math.round(e/a)*a}})}}customElements.define("number-dial",x);
