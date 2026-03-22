import {
  Alert,
  AlertIcon,
  Button,
  CloseButton,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  AlertTitle,
  ModalOverlay,
  Text,
  useToast,
} from "@chakra-ui/react";
import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useReelMaster } from "../../store/reels/reducer";
import { REQUEST_DELETE_MASTER_REELS } from "../../store/reels/reelsActionTypes";
interface Props {
  reel: any;
  isOpen: any;
  onClose: any;
}
const ReelDeleteModal: React.FC<Props> = ({ reel, isOpen, onClose }) => {
  const dispatch = useDispatch();
  const { masterReels, busy, message } = useReelMaster();
  const toast = useToast();

  const { _id, title } = reel;
  useEffect(() => {
    const findCategory = masterReels.find(
      (val: Record<string, any>) => val._id === _id
    );

    if (!findCategory) {
      onClose();
      toast({
        title: "Success.",
        description: "Reel is deleted.",
        status: "success",
        isClosable: true,
        position: "top-right",
      });
    }
  }, [_id, masterReels, onClose]);

  return (
    <Modal isOpen={isOpen} onClose={onClose} closeOnOverlayClick={false}>
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>Delete Reel</ModalHeader>
        <ModalCloseButton disabled={busy} />
        <ModalBody>
          <Text fontWeight="bold" mb="1rem">
            {`Are you sure to delete this ${title} ?`}
          </Text>
        </ModalBody>
        <ModalFooter>
          <Button variant="outline" mr={3} onClick={onClose} disabled={busy}>
            Close
          </Button>
          <Button
            colorScheme="red"
            variant={"outline"}
            mr={3}
            disabled={busy}
            onClick={() => {
              dispatch({
                type: REQUEST_DELETE_MASTER_REELS,
                payload: { _id: reel._id },
              });
            }}
          >
            Submit
          </Button>
        </ModalFooter>
        {message && (
          <ModalFooter>
            <Alert status="error">
              <AlertIcon />
              <AlertTitle mr={2}>{message}</AlertTitle>
              <CloseButton position="absolute" right="8px" top="8px" />
            </Alert>
          </ModalFooter>
        )}
      </ModalContent>
    </Modal>
  );
};

export default ReelDeleteModal;
