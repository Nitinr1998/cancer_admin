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
import { REQUEST_MASTER_USER } from "../../store/user/userActionTypes";
import { useUserMaster } from "../../store/user/reducer";
import UserMasterTable from "../../components/Table/UserMasterTable/UserMasterTable";

const User = () => {
  const { masterUser, busy } = useUserMaster();
  //   const { isOpen, onOpen, onClose } = useDisclosure();
  const dispatch = useDispatch();
  useEffect(() => {
    if (!busy && !(masterUser || []).length) {
      dispatch({ type: REQUEST_MASTER_USER });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [searchQuery, setSearch] = useState("");
  return (
    <>
      <VStack top={5} position="relative" key={"vStack"}>
        <Flex w="92%">
          <Heading ml="8" size="lg" fontWeight="semibold" color="black.400">
            User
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
            </Center>
          </Heading>
        </Flex>
      </VStack>
      <UserMasterTable query={searchQuery} />
      {/* {isOpen && <ArticleMasterEditDrawer isOpen onClose={onClose} />} */}
    </>
  );
};

export default User;
