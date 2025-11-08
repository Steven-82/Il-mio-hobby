
import './App.css';
import Title from './components/Title';
import Paragraph from './components/Paragraph';
import Mark from './components/Mark';
import ViewDate from './components/ViewDate';
import Cambio from './components/Cambio';
import NomeFisso from './components/NomeFisso';
import Contatore from './components/Contatore';
import Timer from './components/Timer';
function App() {
  return (
    <>
      <Title></Title>
      <Paragraph>Ciao sono <Mark><Cambio></Cambio>. </Mark></Paragraph>
      <Paragraph>Ciao mondo. </Paragraph>
      <Mark backgroundColor="yellow">Io <Paragraph>sono </Paragraph>Diego. </Mark>
      <Paragraph fontFamily='Arial'>Ciao sono <Mark backgroundColor="greenyellow">diego. </Mark></Paragraph>
      <ViewDate></ViewDate>
      <Paragraph>ora: <ViewDate>adesso:</ViewDate></Paragraph>
      <Paragraph>ora: <ViewDate>adesso:</ViewDate></Paragraph>
      <Paragraph>Ora </Paragraph>adesso:<ViewDate></ViewDate>
      <Cambio>safa</Cambio>
      <Paragraph fontFamily='Arial'>Ciao sono <Cambio nome="steven2"></Cambio></Paragraph>
      <Paragraph fontFamily='Arial'>Ciao sono <NomeFisso></NomeFisso></Paragraph>
      <Contatore></Contatore>
      <Timer></Timer>

    </>
  );
}


export default App;
