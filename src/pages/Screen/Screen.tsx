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
import { useScreenMaster } from "../../store/screen/reducer";
import { REQUEST_MASTER_SCREEN } from "../../store/screen/screenActionTypes";
import ScreenMasterTable from "../../components/Table/ScreenMasterTable/ScreenMasterTable";

const Screen = () => {
  const { masterScreen, busy } = useScreenMaster();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const dispatch = useDispatch();
  useEffect(() => {
    if (!busy && !(masterScreen || []).length) {
      dispatch({ type: REQUEST_MASTER_SCREEN });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [searchQuery, setSearch] = useState("");
  return (
    <>
      <VStack top={5} position="relative" key={"vStack"}>
        <Flex w="92%">
          <Heading ml="8" size="lg" fontWeight="semibold" color="black.400">
            Screening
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
              {/* <Box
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
                Add Banner
              </Box> */}
            </Center>
          </Heading>
        </Flex>
      </VStack>
      <ScreenMasterTable query={searchQuery} />
      {/* {isOpen && <BlogMasterEditDrawer isOpen onClose={onClose} />} */}
    </>
  );
};

export default Screen;
