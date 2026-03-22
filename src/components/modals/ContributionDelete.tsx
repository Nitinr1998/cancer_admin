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
import { REQUEST_DELETE_MASTER_CONTRIBUTION } from "../../store/contribution/contributionActions";
import { useContributionMaster } from "../../store/contribution/reducer";
interface Props {
  contribution: any;
  isOpen: any;
  onClose: any;
}
const ContributionDelete: React.FC<Props> = ({
  contribution,
  isOpen,
  onClose,
}) => {
  const dispatch = useDispatch();
  const { masterContribution, busy, message } = useContributionMaster();
  const toast = useToast();

  const { _id, title } = contribution;
  useEffect(() => {
    const findCategory = masterContribution.find(
      (val: Record<string, any>) => val._id === _id
    );

    if (!findCategory) {
      onClose();
      toast({
        title: "Success.",
        description: "Contribution is deleted.",
        status: "success",
        isClosable: true,
        position: "top-right",
      });
    }
  }, [_id, masterContribution, onClose]);

  return (
    <Modal isOpen={isOpen} onClose={onClose} closeOnOverlayClick={false}>
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>Delete Contribution</ModalHeader>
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
                type: REQUEST_DELETE_MASTER_CONTRIBUTION,
                payload: { _id: contribution._id },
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

export default ContributionDelete;
