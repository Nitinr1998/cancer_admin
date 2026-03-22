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
import { REQUEST_DELETE_MASTER_DESIGNATION } from "../../store/designation/designationActionTypes";
import { useDesignationMaster } from "../../store/designation/reducer";
interface Props {
  user: any;
  isOpen: any;
  onClose: any;
}
const DesignationDelete: React.FC<Props> = ({ user, isOpen, onClose }) => {
  const dispatch = useDispatch();
  const { masterDesignation, busy, message } = useDesignationMaster();
  const toast = useToast();

  const { _id, designation } = user;
  useEffect(() => {
    const findCategory = masterDesignation.find(
      (val: Record<string, any>) => val._id === _id
    );

    if (!findCategory) {
      onClose();
      toast({
        title: "Success.",
        description: "Designation is deleted.",
        status: "success",
        isClosable: true,
        position: "top-right",
      });
    }
  }, [_id, masterDesignation, onClose]);

  return (
    <Modal isOpen={isOpen} onClose={onClose} closeOnOverlayClick={false}>
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>Delete Designation</ModalHeader>
        <ModalCloseButton disabled={busy} />
        <ModalBody>
          <Text fontWeight="bold" mb="1rem">
            {`Are you sure to delete this ${designation} ?`}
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
                type: REQUEST_DELETE_MASTER_DESIGNATION,
                payload: { _id: user._id },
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

export default DesignationDelete;
