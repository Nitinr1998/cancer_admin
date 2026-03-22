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
import { useTeamMaster } from "../../store/team/reducer";
import { REQUEST_DELETE_MASTER_TEAM } from "../../store/team/teamActionTypes";
import { useUserMaster } from "../../store/user/reducer";
import { REQUEST_DELETE_MASTER_USER } from "../../store/user/userActionTypes";
interface Props {
  team: any;
  isOpen: any;
  onClose: any;
}
const TeamDeleteModal: React.FC<Props> = ({ team, isOpen, onClose }) => {
  const dispatch = useDispatch();
  const { masterTeam, busy, message } = useTeamMaster();
  const toast = useToast();

  const { _id, name } = team;
  useEffect(() => {
    const findCategory = masterTeam.find(
      (val: Record<string, any>) => val._id === _id
    );

    if (!findCategory) {
      onClose();
      toast({
        title: "Success.",
        description: "Team is deleted.",
        status: "success",
        isClosable: true,
        position: "top-right",
      });
    }
  }, [_id, masterTeam, onClose]);

  return (
    <Modal isOpen={isOpen} onClose={onClose} closeOnOverlayClick={false}>
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>Delete Team</ModalHeader>
        <ModalCloseButton disabled={busy} />
        <ModalBody>
          <Text fontWeight="bold" mb="1rem">
            {`Are you sure to delete this ${name} ?`}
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
                type: REQUEST_DELETE_MASTER_TEAM,
                payload: { _id: team._id },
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

export default TeamDeleteModal;
