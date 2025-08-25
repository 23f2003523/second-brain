interface inputprops {
  placeholder? : string ;
  ref? : any ;
  value? : string 
}

export function Input ({placeholder , ref , value} : inputprops) {
  return(
    <input className="px-4 py-2 border m-2 rounded-lg" value={value} type="text" ref={ref} placeholder = {placeholder} />
  )
}