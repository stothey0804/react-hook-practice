import './App.css'
import { useForm, type SubmitHandler } from 'react-hook-form'

type Inputs = {
  example: string
  exampleRequired: string
}


function App() {

  const { register, handleSubmit, formState: { errors } } = useForm<Inputs>()

  const onSubmit: SubmitHandler<Inputs> = (data) => console.log(data);

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register("example")} defaultValue="test"/>
      <input {...register("exampleRequired", { required: true })} />
      {errors.exampleRequired && <span>This field is required</span>}

      <input type="submit" />
    </form>
  )
}

export default App
