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
import { REQUEST_MASTER_REELS } from "../../store/reels/reelsActionTypes";
import { useReelMaster } from "../../store/reels/reducer";
import ReelMasterEditDrawer from "../../components/drawer/ReelMasterEditDrawer";
import ReelsMasterTable from "../../components/Table/ReelsMasterTable/ReelsMasterTable";

const Reels = () => {
  const { masterReels, busy } = useReelMaster();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const dispatch = useDispatch();
  useEffect(() => {
    if (!busy && !(masterReels || []).length) {
      dispatch({ type: REQUEST_MASTER_REELS });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [searchQuery, setSearch] = useState("");
  return (
    <>
      <VStack top={5} position="relative" key={"vStack"}>
        <Flex w="92%">
          <Heading ml="8" size="lg" fontWeight="semibold" color="black.400">
            Reels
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
                Add Reels
              </Box>
            </Center>
          </Heading>
        </Flex>
      </VStack>
      <ReelsMasterTable query={searchQuery} />
      {isOpen && <ReelMasterEditDrawer isOpen onClose={onClose} />}
    </>
  );
};

export default Reels;
