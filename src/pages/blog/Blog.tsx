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
import { REQUEST_MASTER_BLOG } from "../../store/blog/blogActionTypes";
import { useBlogMaster } from "../../store/blog/reducer";
import BlogMasterTable from "../../components/Table/BlogMasterTable/BlogMasterTable";
import BlogMasterEditDrawer from "../../components/drawer/BlogMasterEditDrawer";

const Blog = () => {
  const { masterBlog, busy } = useBlogMaster();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const dispatch = useDispatch();
  useEffect(() => {
    if (!busy && !(masterBlog || []).length) {
      dispatch({ type: REQUEST_MASTER_BLOG });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [searchQuery, setSearch] = useState("");
  return (
    <>
      <VStack top={5} position="relative" key={"vStack"}>
        <Flex w="92%">
          <Heading ml="8" size="lg" fontWeight="semibold" color="black.400">
            Banner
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
                Add Banner
              </Box>
            </Center>
          </Heading>
        </Flex>
      </VStack>
      <BlogMasterTable query={searchQuery} />
      {isOpen && <BlogMasterEditDrawer isOpen onClose={onClose} />}
    </>
  );
};

export default Blog;
