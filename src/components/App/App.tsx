import Section from "../Section/Section";
import Container from "../Container/Container";
import Form from "../Form/Form";
import { Toaster } from "react-hot-toast";
import { useState } from "react";
import type { Photo } from "../../types/photo";
import { getPhotos } from "../../services/photos";
import PhotosGallery from "../PhotosGallery/PhotosGallery";
import Loader from "../Loader/Loader";
import Text from "../Text/Text";
import Modal from "../Modal/Modal";

export default function App() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);


  const handleSearch = async (query: string) => {
    try {
      setIsLoading(true);
      setIsError(false);
      setPhotos([]);

      const newPhotos = await getPhotos(query);
      setPhotos(newPhotos);
      
    } catch (error) {
      console.log(error);
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
    
  }

  return (
    <>
      <Section>
        <Container>
          <Form onSubmit={handleSearch} />
          {isLoading && <Loader />}
          {isError && (
  <Text textAlign="center">
    Something went wrong. Please try again.
  </Text>
)}

          {photos.length > 0 && <PhotosGallery photos={ photos} onSelect={setSelectedPhoto} />}
        </Container>
      </Section>
      <Toaster position='top-right' />
      {selectedPhoto && (
  <Modal onClose={() => setSelectedPhoto(null)}>
    <img src={selectedPhoto.src.original} alt={selectedPhoto.alt} />
  </Modal>
)}
    </>
  );
}
