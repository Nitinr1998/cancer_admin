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
import { REQUEST_DELETE_MASTER_MISSION } from "../../store/mission/missionActionTypes";
import { useMissionMaster } from "../../store/mission/reducer";
interface Props {
  mission: any;
  isOpen: any;
  onClose: any;
}
const MissionDeleteModal: React.FC<Props> = ({ mission, isOpen, onClose }) => {
  const dispatch = useDispatch();
  const { masterMission, busy, message } = useMissionMaster();
  const toast = useToast();

  const { _id, name } = mission;
  useEffect(() => {
    const findCategory = masterMission.find(
      (val: Record<string, any>) => val._id === _id
    );

    if (!findCategory) {
      onClose();
      toast({
        title: "Success.",
        description: "Our Mission is deleted.",
        status: "success",
        isClosable: true,
        position: "top-right",
      });
    }
  }, [_id, masterMission, onClose]);

  return (
    <Modal isOpen={isOpen} onClose={onClose} closeOnOverlayClick={false}>
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>Delete Our Mission</ModalHeader>
        <ModalCloseButton disabled={busy} />
        <ModalBody>
          <Text fontWeight="bold" mb="1rem">
            {`Are you sure to delete this mission ?`}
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
                type: REQUEST_DELETE_MASTER_MISSION,
                payload: { _id: mission._id },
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

export default MissionDeleteModal;
