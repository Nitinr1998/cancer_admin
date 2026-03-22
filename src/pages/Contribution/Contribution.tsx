import { useEffect, useState } from "react";

import { useDispatch } from "react-redux";
import {
  Box,
  Button,
  Center,
  Flex,
  Heading,
  Input,
  Spacer,
  useDisclosure,
  VStack,
} from "@chakra-ui/react";
import DesignationEditDrawer from "../../components/drawer/DesignationEditDrawer";
import { REQUEST_MASTER_CONTRIBUTION } from "../../store/contribution/contributionActions";
import { useContributionMaster } from "../../store/contribution/reducer";
import ContributionMasterTable from "../../components/Table/ContributionMasterTable/ContributionMasterTable";
import ContributionDrawer from "../../components/drawer/ContributionDrawer";

const Contribution = () => {
  const { masterContribution, busy } = useContributionMaster();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const dispatch = useDispatch();
  useEffect(() => {
    if (!busy && !(masterContribution || []).length) {
      dispatch({ type: REQUEST_MASTER_CONTRIBUTION });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  // console.log(masterDesignation);
  const [searchQuery, setSearch] = useState("");
  return (
    <>
      <VStack top={5} position="relative" key={"vStack"}>
        <Flex w="92%">
          <Heading ml="8" size="lg" fontWeight="semibold" color="black.400">
            Contribution
          </Heading>
          <Spacer></Spacer>
          <Heading size="md" fontWeight="semibold">
            <Center>
              <Input
                id="search"
                type="text"
                placeholder="Search..."
                mr={5}
                onChange={(e) => {
                  setSearch(e.target.value);
                }}
              ></Input>
              <Box
                bg="tomato"
                w="310px"
                color="white"
                p={3}
                onClick={() => {
                  onOpen();
                  //   setaddErrorMsg("");
                }}
                style={{ cursor: "pointer" }}
              >
                Add Contribution
              </Box>
            </Center>
          </Heading>
        </Flex>
      </VStack>
      <ContributionMasterTable query={searchQuery} />
      {isOpen && <ContributionDrawer isOpen onClose={onClose} />}
    </>
  );
};

export default Contribution;
