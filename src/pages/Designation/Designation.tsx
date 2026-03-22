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
import { useDesignationMaster } from "../../store/designation/reducer";
import { REQUEST_MASTER_DESIGNATION } from "../../store/designation/designationActionTypes";
import DesignationMasterTable from "../../components/Table/DesignationMasterTable/DesignationMasterTable";
import DesignationEditDrawer from "../../components/drawer/DesignationEditDrawer";

const Designation = () => {
  const { masterDesignation, busy } = useDesignationMaster();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const dispatch = useDispatch();
  useEffect(() => {
    if (!busy && !(masterDesignation || []).length) {
      dispatch({ type: REQUEST_MASTER_DESIGNATION });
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
            Designation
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
                w="290px"
                color="white"
                p={3}
                onClick={() => {
                  onOpen();
                  //   setaddErrorMsg("");
                }}
                style={{ cursor: "pointer" }}
              >
                Add Designation
              </Box>
            </Center>
          </Heading>
        </Flex>
      </VStack>
      <DesignationMasterTable query={searchQuery} />
      {isOpen && <DesignationEditDrawer isOpen onClose={onClose} />}
    </>
  );
};

export default Designation;
