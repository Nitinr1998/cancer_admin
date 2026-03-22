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
import { useMissionMaster } from "../../store/mission/reducer";
import { REQUEST_MASTER_MISSION } from "../../store/mission/missionActionTypes";
import MissionMasterTable from "../../components/Table/MissionMasterTable/MissionMasterTable";
import MissionEditDrawer from "../../components/drawer/MissionEditDrawer";

const OurMission = () => {
  const { masterMission, busy } = useMissionMaster();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const dispatch = useDispatch();
  useEffect(() => {
    if (!busy && !(masterMission || []).length) {
      dispatch({ type: REQUEST_MASTER_MISSION });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [searchQuery, setSearch] = useState("");
  return (
    <>
      <VStack top={5} position="relative" key={"vStack"}>
        <Flex w="92%">
          <Heading ml="8" size="lg" fontWeight="semibold" color="black.400">
            Our Mission
          </Heading>
          <Spacer></Spacer>
          <Heading size="md" fontWeight="semibold">
            <Center>
              {/* <Input
                id="search"
                type="text"
                placeholder="Search..."
                mr={5}
                onChange={(e) => {
                  setSearch(e.target.value);
                }}
              ></Input> */}
              <Box
                bg="tomato"
                // w="200px"
                color="white"
                p={3}
                onClick={() => {
                  onOpen();
                  //   setaddErrorMsg("");
                }}
                style={{ cursor: "pointer" }}
              >
                Add Our Mission
              </Box>
            </Center>
          </Heading>
        </Flex>
      </VStack>
      <MissionMasterTable query={searchQuery} />
      {isOpen && <MissionEditDrawer isOpen onClose={onClose} />}
    </>
  );
};

export default OurMission;
