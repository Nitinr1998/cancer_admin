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
import { get } from "lodash";
import ArticleMasterEditDrawer from "../../components/drawer/ArticleMasterEditDrawer";
import { useArticleMaster } from "../../store/article/reducer";
import { REQUEST_MASTER_ARTICLE } from "../../store/article/articleActionTypes";
import ArticleMasterTable from "../../components/Table/ArticleMasterTable/ArticleMasterTable";

const Article = () => {
  const { masterArticle, busy } = useArticleMaster();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const dispatch = useDispatch();
  useEffect(() => {
    if (!busy && !(masterArticle || []).length) {
      dispatch({ type: REQUEST_MASTER_ARTICLE });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [searchQuery, setSearch] = useState("");
  return (
    <>
      <VStack top={5} position="relative" key={"vStack"}>
        <Flex w="92%">
          <Heading ml="8" size="lg" fontWeight="semibold" color="black.400">
            Feature Article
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
                Add Feature Article
              </Box>
            </Center>
          </Heading>
        </Flex>
      </VStack>
      <ArticleMasterTable query={searchQuery} />
      {isOpen && <ArticleMasterEditDrawer isOpen onClose={onClose} />}
    </>
  );
};

export default Article;
