import React from "react";
import {
  useDisclosure,
  Drawer,
  DrawerBody,
  DrawerHeader,
  DrawerOverlay,
  DrawerContent,
  DrawerCloseButton,
  IconButton,
  Flex,
  Spacer,
  VStack,
  DrawerFooter,
} from "@chakra-ui/react";
import { FiMenu, FiUser, FiEdit, FiCalendar } from "react-icons/fi";
import { FaArrowsAlt } from "react-icons/fa";
import { AiOutlineFieldTime } from "react-icons/ai";
import { RiCoupon2Line } from "react-icons/ri";
import { MdCategory, MdOutlineProductionQuantityLimits } from "react-icons/md";
import { Link } from "react-router-dom";
import NavItem from "./NavItem";
import { useDispatch } from "react-redux";
import { BiLogOut, BiNews } from "react-icons/bi";
import { MdLocationOn } from "react-icons/md";

import { REQUEST_LOGOUT_USER } from "../../store/auth/authActionType";

export default function Sidebar() {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const btnRef = React.useRef();
  const btnRefs = React.useRef();
  const dispatch = useDispatch();

  return (
    <>
      <IconButton
        icon={<FiMenu />}
        //@ts-ignore
        ref={btnRef}
        onClick={onOpen}
        top={5}
        left={5}
        bg="transparent"
        position="fixed"
        zIndex={300}
        backgroundColor={"white"}
        _hover={{ color: "white", backgroundColor: "#DE0E30" }}
      ></IconButton>

      <Drawer
        isOpen={isOpen}
        placement="left"
        onClose={onClose}
        //@ts-ignore
        finalFocusRef={btnRef}
      >
        <DrawerOverlay />
        <DrawerContent>
          <DrawerCloseButton
            _focus={{ border: "none" }}
            my={1.5}
            color="white"
            _hover={{
              bg: "#DE0E30",
              color: "white",
            }}
          />
          <DrawerHeader
            borderBottomWidth="1px"
            fontWeight="bold"
            textAlign="center"
            background={"Black"}
            color="#DE0E30"
          >
            CancerApp admin
          </DrawerHeader>

          <DrawerBody onClick={onClose}>
            <Flex height="100%">
              <VStack alignItems="baseline" w={"100%"}>
                {/* <Link to="/">
                  <NavItem icon={FiCalendar} title="Dashboard" />
                </Link>
                */}
                <Link to="/" style={{ width: "100%" }}>
                  <NavItem icon={FaArrowsAlt} title="User" />
                </Link>

                <Link to="/article" style={{ width: "100%" }}>
                  <NavItem icon={MdCategory} title="Feature Article" />
                </Link>

                <Link to="/designation" style={{ width: "100%" }}>
                  <NavItem icon={BiNews} title="Designation" />
                </Link>

                <Link to="/team" style={{ width: "100%" }}>
                  <NavItem icon={FaArrowsAlt} title="Team" />
                </Link>

                <Link to="/reels" style={{ width: "100%" }}>
                  <NavItem icon={BiNews} title="Reels" />
                </Link>

                <Link to="/blogs" style={{ width: "100%" }}>
                  <NavItem icon={AiOutlineFieldTime} title="Banner" />
                </Link>

                <Link to="/missions" style={{ width: "100%" }}>
                  <NavItem icon={FaArrowsAlt} title="Our Mission" />
                </Link>

                <Link to="/contribution">
                  <NavItem icon={FiCalendar} title="Contribution" />
                </Link>

                <Link to="/screening" style={{ width: "100%" }}>
                  <NavItem icon={BiNews} title="Screening" />
                </Link>

                <Link to="/address" style={{ width: "100%" }}>
                  <NavItem icon={MdLocationOn} title="Address" />
                </Link>

                {/* <Link to="/tags" style={{ width: '100%' }}>
                  <NavItem icon={FaArrowsAlt} title="Tag" />
                </Link>

                <Link to="/blogs" style={{ width: '100%' }}>
                  <NavItem icon={BiNews} title="Blog" />
                </Link>

                <Link to="/story" style={{ width: '100%' }}>
                  <NavItem icon={AiOutlineFieldTime} title="Story" />
                </Link> */}
              </VStack>
            </Flex>
          </DrawerBody>
          <DrawerFooter>
            <IconButton
              icon={<NavItem icon={BiLogOut} title="Logout" />}
              aria-label="Logout"
              //@ts-ignore
              ref={btnRefs}
              title="LogOut"
              onClick={() => {
                localStorage.clear();
                window.location.reload();
                dispatch({ type: REQUEST_LOGOUT_USER });
              }}
            />
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </>
  );
}
