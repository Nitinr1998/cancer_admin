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
import { REQUEST_MASTER_TEAM } from "../../store/team/teamActionTypes";
import { useTeamMaster } from "../../store/team/reducer";
import TeamMasterTable from "../../components/Table/TeamMasterTable/TeamMasterTable";
import TeamMasterEditDrawer from "../../components/drawer/TeamMasterEditDrawer";
import { REQUEST_MASTER_DESIGNATION } from "../../store/designation/designationActionTypes";
import { useDesignationMaster } from "../../store/designation/reducer";

const Team = () => {
  const { masterTeam, busy } = useTeamMaster();
  const { masterDesignation, busy: desBusy } = useDesignationMaster();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const dispatch = useDispatch();
  useEffect(() => {
    if (!busy && !(masterTeam || []).length) {
      dispatch({ type: REQUEST_MASTER_TEAM });
    }
    if (!desBusy && !(masterDesignation || []).length) {
      dispatch({ type: REQUEST_MASTER_DESIGNATION });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [searchQuery, setSearch] = useState("");
  return (
    <>
      <VStack top={5} position="relative" key={"vStack"}>
        <Flex w="92%">
          <Heading ml="8" size="lg" fontWeight="semibold" color="black.400">
            Team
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
                w="200px"
                color="white"
                p={3}
                onClick={() => {
                  onOpen();
                  //   setaddErrorMsg("");
                }}
                style={{ cursor: "pointer" }}
              >
                Add Team
              </Box>
            </Center>
          </Heading>
        </Flex>
      </VStack>
      <TeamMasterTable query={searchQuery} />
      {isOpen && <TeamMasterEditDrawer isOpen onClose={onClose} />}
    </>
  );
};

export default Team;
