import { Label, TextInput, Button } from "flowbite-react";

export default function ContactForm() {
  return (
    <form className="flex flex-col gap-4 p-10">
      <div>
        <Label htmlFor="email" value="Email" />
        <TextInput id="email" type="email" placeholder="ton@email.com" required />
      </div>
      <div>
        <Label htmlFor="message" value="Message" />
        <TextInput id="message" type="text" placeholder="Ton message..." required />
      </div>
      <Button type="submit">Envoyer</Button>
    </form>
  );
}