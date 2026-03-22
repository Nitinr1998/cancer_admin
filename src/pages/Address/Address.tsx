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
import { REQUEST_MASTER_ADDRESS } from "../../store/address/addressActions";
import { useAddressMaster } from "../../store/address/reducer";
import AddressMasterTable from "../../components/Table/AddressMasterTable/AddressMasterTable";
import AddressMasterEditDrawer from "../../components/drawer/AddressMasterEditDrawer";

const Address = () => {
  const { masterAddress, busy } = useAddressMaster();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const dispatch = useDispatch();
  useEffect(() => {
    if (!busy && !(masterAddress || []).length) {
      dispatch({ type: REQUEST_MASTER_ADDRESS });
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
            Address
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
                // w="310px"
                color="white"
                p={3}
                onClick={() => {
                  onOpen();
                  //   setaddErrorMsg("");
                }}
                style={{ cursor: "pointer" }}
              >
                Add Address
              </Box>
            </Center>
          </Heading>
        </Flex>
      </VStack>
      <AddressMasterTable query={searchQuery} />
      {isOpen && <AddressMasterEditDrawer isOpen onClose={onClose} />}
    </>
  );
};

export default Address;
