import { Spinner, useDisclosure, useToast } from "@chakra-ui/react";
import { Spin, Table } from "antd";
import axios from "axios";
import { get } from "lodash";
import { useEffect, useMemo, useState } from "react";
import { FiEdit } from "react-icons/fi";
import { RiDeleteBin6Line } from "react-icons/ri";
import { useDispatch } from "react-redux";
import { REQUEST_MASTER_ARTICLE } from "../../../store/article/articleActionTypes";
import { useArticleMaster } from "../../../store/article/reducer";
import ArticleMasterEditDrawer from "../../drawer/ArticleMasterEditDrawer";
import ArticleDeleteConfirmation from "../../modals/ArticleDeleteConfirmation";

interface Props {
  query: string;
}

const ArticleMasterTable: React.FC<Props> = ({ query }) => {
  const dispatch = useDispatch();
  const { masterArticle, busy } = useArticleMaster();
  const [val, setVal] = useState<any>([]);
  const [loader, setLoader] = useState(false);
  const toast = useToast();

  const searchColumns = useMemo(() => ["title", "value.tagId"], []);

  const search = (account: Record<string, any>) => {
    return searchColumns.some((column) => {
      return (
        get(account, column, "")
          .toString()
          .toLowerCase()
          .indexOf(query.toLowerCase()) > -1
      );
    });
  };
  const [targetData, setTargetData] = useState<any>();

  const updates = (value: any) => {
    setTargetData(value);
    onViewOpen();
  };

  const {
    isOpen: isViewOpen,
    onOpen: onViewOpen,
    onClose: onViewClose,
  } = useDisclosure();
  const {
    isOpen: isDeleteOpen,
    onOpen: onDeleteOpen,
    onClose: onDeleteClose,
  } = useDisclosure();

  const deletes = (value: any) => {
    setTargetData(value);
    onDeleteOpen();
    // console.log(eventMaster);
  };

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setData(
      masterArticle.filter(search).map((value: any, index: number) => ({
        _id: value._id,
        key: index + 1,
        Index: index + 1,
        title: value.title,
        description:
          value.description.slice(0, 30) +
          (`${value.description}`.length > 30 ? "..." : ""),
        isFeatured: value.isFeatured ? "Yes" : "No",
        imageId: value.imageId
          ? `${process.env.REACT_APP_IMAGE_URL}/${value.imageId.url}`
          : "/logo512.png",
        value: value,
      }))
    );
    setLoading(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [masterArticle, query]);
  const submitNotification = () => {
    setLoader(true);
    const inputs: any = document.querySelectorAll(".check2");
    for (let i = 0; i < inputs.length; i++) {
      inputs[i].checked = false;
    }
    console.log(val);
    if (val.length <= 5 && val.length !== 0) {
      axios({
        method: "patch",
        url: `${process.env.REACT_APP_BASE_URL}/admin/featuredArticle/trueFeaturedArticle`,
        data: { TrueFeaturedArticles: val },
        withCredentials: true,
        headers: {
          "Access-Control-Allow-Credentials": "true",
        },
      })
        .then((res) => {
          toast({
            title: "Success",
            // description: "Successfully send.",
            status: "success",
            isClosable: true,
            position: "top-right",
          });
          setLoader(false);
          setVal([]);
          dispatch({ type: REQUEST_MASTER_ARTICLE });
        })
        .catch((error) => {
          console.log(error);
          toast({
            title: `Error`,
            description: `${error.response.data.message}`,
            status: "error",
            position: "top-right",
            isClosable: true,
          });
          setLoader(false);
          setVal([]);
        });
    } else {
      setLoader(false);
      toast({
        title: `Error`,
        description: "please select only 5 article",
        status: "error",
        position: "top-right",
        isClosable: true,
      });
    }
  };

  const columns = [
    {
      // title: "Name",
      dataIndex: "value",
      width: 40,
      render: (value: any, record: any, rowIndex: any) => (
        <input
          // checked={value.isFeatured}
          // value={value.isFeatured}
          type="checkbox"
          className="check2"
          onChange={(e) => {
            if (e.target.checked) {
              setVal([...val, value._id]);
            } else {
              setVal(val.filter((item: any) => item !== value._id));
            }
          }}
        />
      ),
    },
    {
      title: "SR N0.",
      dataIndex: "Index",
      width: 80,
    },
    {
      title: "IMAGE",
      dataIndex: "imageId",
      width: 130,
      render: (r: any) => (
        <img
          style={{ width: "70px", height: "70px" }}
          src={`${r}`}
          alt="Blog"
        />
      ),
    },
    {
      title: "TITLE",
      dataIndex: "title",
    },
    {
      title: "DESCRIPTION",
      dataIndex: "description",
    },
    {
      title: "IsFeatured",
      dataIndex: "isFeatured",
    },
    {
      title: "ACTION",
      dataIndex: "value",
      render: (value: any) => (
        <>
          <button
            className="editbtn"
            onClick={() => {
              updates(value);
            }}
          >
            <FiEdit className="icon" />
          </button>
          <button
            className="deletebtn"
            onClick={() => {
              deletes(value);
            }}
          >
            <RiDeleteBin6Line className="icon" />
          </button>
        </>
      ),
    },
  ];

  return (
    <>
      <div
        style={{
          width: "92vw",
          maxWidth: "92vw",
          height: "86vh",
          top: "6vh ",
          left: "4vw",
          position: "relative",
        }}
      >
        <div>
          <button className="notificationBtn" onClick={submitNotification}>
            {loader ? (
              <Spinner
                thickness="4px"
                speed="0.65s"
                emptyColor="gray.200"
                color="white"
                size="sm"
                mr="2"
              />
            ) : (
              ""
            )}
            IsFeatured
          </button>
        </div>
        {loading ? (
          <Spin size="large" />
        ) : (
          <Table
            columns={columns}
            dataSource={data}
            loading={busy && masterArticle.length === 0 ? true : false}
            scroll={{ y: "calc(68vh - 4em)", x: true }}
          />
        )}
      </div>

      {isDeleteOpen && targetData && (
        <ArticleDeleteConfirmation
          article={targetData}
          isOpen={isDeleteOpen}
          onClose={onDeleteClose}
        />
      )}
      {isViewOpen && (
        <ArticleMasterEditDrawer
          isOpen={isViewOpen}
          onClose={onViewClose}
          article={targetData}
        />
      )}
    </>
  );
};

export default ArticleMasterTable;
