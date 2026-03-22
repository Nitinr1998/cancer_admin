import { useEffect, useState } from "react";
import {
  Box,
  Flex,
  Heading,
  Text,
  FormControl,
  FormLabel,
  Input,
  Image,
  Button,
  useToast,
  CircularProgress,
  Center,
} from "@chakra-ui/react";
import axios from "axios";
import Joi from "joi";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { SET_USER } from "../../store/auth/authActionType";
import validator from "validator";

const loginSchema = Joi.object({
  email: Joi.string().custom((v) => {
    if (validator.isEmail(v)) {
      return v;
    }
    const phoneRegex = /^\+([0-9]{1,3})\)?[\s]?[0-9]{6,14}$/;
    if (phoneRegex.test(v)) {
      return v;
    }
    throw new Error("Please Provide valid data");
  }),
  password: Joi.string().required(),
});
const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const toast = useToast();
  useEffect(() => {
    if (errorMsg) {
      toast({
        title: `Error`,
        description: errorMsg,
        status: "error",
        position: "top-right",
        isClosable: true,
      });
    }
  }, [errorMsg]);
  let navigate = useNavigate();
  const dispatch = useDispatch();
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const login = () => {
    const data = {
      email,
      password,
    };
    // console.log(data);

    if (loginSchema.validate(data).error) {
      if (
        loginSchema.validate(data).error?.message ===
        `"email" is not allowed to be empty`
      ) {
        setErrorMsg("Please enter Email / Phone");
      } else if (
        loginSchema.validate(data).error?.message ===
        `"password" is not allowed to be empty`
      ) {
        setErrorMsg("Please enter Password");
      } else if (
        loginSchema.validate(data).error?.message ===
        `"email" failed custom validation because Please Provide valid data`
      ) {
        setErrorMsg("Please enter valid Email / Phone");
      }
      setIsSubmitting(false);
      return;
    } else {
      const payloadValue = loginSchema.validate(data).value;
      axios({
        method: "post",
        url: `${process.env.REACT_APP_BASE_URL}/admin/auth/login`,
        data: payloadValue,
        withCredentials: true,
        headers: {
          "Access-Control-Allow-Credentials": "true",
        },
      })
        .then((res) => {
          localStorage.setItem(
            "token",
            res.headers["X-Auth-Token"] || res.headers["x-auth-token"]
          );
          // setToken(res.headers["X-Auth-Token"] || res.headers["x-auth-token"]);
          if (res.data.userType !== "ADMIN") {
            alert("only admin can login");
          }
          dispatch({ type: SET_USER, payload: res.data });
          navigate("../");
        })
        .catch((error) => {
          setIsSubmitting(false);
          toast({
            title: `Error`,
            description: error.response.data.message
              ? error.response.data.message
              : "Something happened wrong try again after sometime.",
            status: "error",
            position: "top-right",
            isClosable: true,
          });
          // if (error === "Error: Network Error") {
          //   setErrorMsg(
          //     "Something went wrong, please try again after some time or Refresh the Page."
          //   );
          // } else if (error.response.status === 401) {
          //   setErrorMsg(error.response.data.message);
          // } else if (error.response.status === 500) {
          //   setErrorMsg("Something happened wrong try again after sometime.");
          // } else if (error.response.status === 422) {
          //   setErrorMsg(error.response.data.message);
          // } else if (error.response.status === 415) {
          //   setErrorMsg(error.response.data.message);
          // }
          // setErrorMsg("Something happened wrong try again after sometime.");
        });
    }
  };
  return (
    <Flex
      minHeight="100vh"
      width="full"
      align="center"
      px="5"
      background="#071A1E"
    >
      <Box
        borderWidth={1}
        w="50%"
        px={4}
        width="full"
        maxWidth="500px"
        borderRadius={4}
        border="none"
        mx="auto"
        textAlign="center"
      >
        <Box p={4}>
          <Box>
            <Text>
              <br></br>
            </Text>
            <Heading color="#DE0E30">Sign In to Your Account</Heading>
            <Text>
              <br></br>
            </Text>
            {/* <Text color="red" mt={4}>
              {errorMsg}
            </Text> */}
          </Box>
          <Box my={10} textAlign="center">
            <FormControl isRequired mb="9">
              <FormLabel color="white" pl="1" mb="5">
                Enter Username{" "}
              </FormLabel>
              <Input
                type="email"
                placeholder="Enter your Email"
                backgroundColor="white"
                onChange={(e) => setEmail(e.target.value)}
                borderRadius="50px"
              />
            </FormControl>

            <FormControl mt={4} isRequired mb={5}>
              <FormLabel color="white" pl="1" mb="5">
                Password
              </FormLabel>
              <Input
                type="password"
                backgroundColor="white"
                placeholder="Enter your password"
                borderRadius="50px"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    setIsSubmitting(true);
                    login();
                  }
                }}
                onChange={(e) => setPassword(e.target.value)}
              />
            </FormControl>

            <Button
              bg="#DE0E30"
              color="white"
              // width="90px"
              borderRadius="50px"
              _hover={{ color: "#DE0E30", bg: "white" }}
              mt={9}
              px="5"
              onClick={() => {
                setIsSubmitting(true);
                login();
              }}
            >
              {isSubmitting ? (
                <Center>
                  <CircularProgress
                    size={7}
                    isIndeterminate
                    color="#DE0E30"
                    mx="3"
                  />
                </Center>
              ) : (
                ""
              )}
              Sign In
            </Button>
          </Box>
        </Box>
      </Box>
    </Flex>
  );
};

export default Login;
