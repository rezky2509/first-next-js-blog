On the onSubmit function, 
it is not recommended to define the argument type. 
example
  onSubmit: async(value:z.infer<typeof zodDefinition>)=>{}

This is because, an object of value is containing 
TFormData (from FormOptions in FormApi.d.ts)
Manually writing onSubmit: async ({ value }: { value: ... }) is redundant and can silently drift out of sync with defaultValues or weaken inference for formApi / meta.

If you want to enforce a specific type (for example from Zod), type defaultValues instead and let onSubmit