import { InputContaier } from "./styles";

export default function Input({value}) {
  return (
    <InputContaier>
        <input 
          disabled
          value={value} 
        />
    </InputContaier>
  )
}