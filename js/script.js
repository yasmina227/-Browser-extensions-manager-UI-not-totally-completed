let mode_btn = document.querySelector(".mode-btn");
let main_con = document.querySelector(".main-con");
let logo_head = document.querySelector(".logo");
let items =document.querySelectorAll(".item");
let divs_head=document.querySelectorAll(".divs_head");
let remove_btn=document.querySelectorAll(".item_btn");
let main_btns=document.querySelectorAll("#main_btn");
let progress_btn=document.querySelectorAll(".switch_progress");
let progress_circ=document.querySelector(".circ");
let switch_btn=document.querySelector(".switch");

let progress=true;
let change = false ;
switch_btn.addEventListener("click",function(){
    if(progress){
    progress_btn.forEach(function(fun){
        fun.style.width="0";
        progress=false;
    })}else{
        progress_btn.forEach(function(fun){
        fun.style.width="100%";
        progress=true;
    })
    }
})
mode_btn.addEventListener("click",function(){
    if(!change){
    main_con.style .backgroundColor="hsl(217, 61%, 90%)";
    document.querySelector(".head").style.backgroundColor="hsl(200, 60%, 99%)";
    logo_head.src="assets/images/logo.svg";
    document.querySelector(".mode-logo").src="assets/images/icon-moon.svg";
    mode_btn.style.backgroundColor="hsl(0, 0%, 93%)";
    document.querySelector(".frist-txt").style.color="hsl(0, 0%, 0%)";
   
    
    change=true;
    }else{
        main_con.style .backgroundColor="hsl(227, 75%, 14%)";
    document.querySelector(".head").style.backgroundColor="hsl(226, 25%, 17%)";
    logo_head.src="assets/images/logo - Copy.svg"
    document.querySelector(".mode-logo").src="assets/images/icon-sun.svg"
    mode_btn.style.backgroundColor="hsl(225, 23%, 24%)"
    document.querySelector(".frist-txt").style.color="hsl(0, 0%, 100%)"
    
    
    change=false
    };
}
)
function Click (item1,color1,style_act,color2){
     this.item1=item1;
    let self =this;
    
    mode_btn.addEventListener("click",function(){
        self.item1.forEach(function(el){
       if(!change){
         el.style[style_act]=color1;
         change=false;
       }else{
        el.style[style_act]=color2;
        change=true;
       }})
    })
}
let small_divs =new Click(items,"hsl(226, 25%, 17%)","backgroundColor","hsl(200, 60%, 99%)");
let small_head =new Click(divs_head,"hsl(0, 0%, 78%)","color","hsl(226, 25%, 17%)");
let rmv_txt=new Click(remove_btn,"hsl(0, 0%, 78%)","color","hsl(226, 25%, 17%)");
let rmv_brdr=new Click(remove_btn,"hsl(0, 0%, 78%)","borderColor","hsl(226, 25%, 17%)");
let main_btns_bg =new Click(main_btns,"hsl(225, 23%, 24%)","backgroundColor","hsl(200, 60%, 99%)");
let main_btns_txt =new Click(main_btns,"hsl(200, 60%, 99%)","color","hsl(225, 23%, 24%)");
