import { Welcome } from './Welcome.jsx'
import { Hello } from './Hello.jsx'
import { Button } from './Button.jsx'
import { ContactForm } from './ContactForm.jsx'
import { StyledForm } from './StyledForm.jsx'
import { CandidateProfile } from './CandidateProfile.jsx'
import './App.css'
import { Greeting } from './Greeting.jsx' 
import { UserProfile } from './UserProfile.jsx'
import { CardWrapper } from './CardWrapper.jsx'
import { UserDetails } from './UserDetails.jsx'
import { ProductList } from './ProductList.jsx'
import { NameList } from './NameList.jsx'
import { Product } from './Product.jsx'



function App() {
  return (
   <div>
    <NameList />
    <ProductList />
    <UserDetails name="Abdi Hassan" isOnline={true} isPremium={true} isNewUser={true} role="admin"/>
    <UserDetails name="Ayub" isOnline={true} hideOffline={ true } role="vip"/>
    <CardWrapper title="User profile">
      <p>Abdi Hassan</p>
      <p>abdi@gmail.com</p>
      <button>Edit Profile</button>
    </CardWrapper>

    <Greeting name="Abdulmuhaymin" message="Welcome" />
    <Greeting name="yahya"/>
    <Greeting message="Good morning"/>
    <Greeting />

    <Product title="Gaming Laptop" price={999.99} inStock={true} categories={['Electronics', 'Computers', "Gaming"]} />
    <Welcome name="kassim" alias="batman" />
    <Welcome name="ayub" alias="superman" />
    <Welcome name="Halima" alias="spiderwoman" />
    <StyledForm />
    <ContactForm />
    <UserProfile />
    <CandidateProfile />
    <Hello />
   
    <Button />
    </div>
  )
}

export default App
