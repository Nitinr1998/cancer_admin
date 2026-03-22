import { useDisclosure } from "@chakra-ui/react";
import { Spin, Table } from "antd";
import { get } from "lodash";
import moment from "moment";
import { useEffect, useMemo, useState } from "react";
import { FiEdit } from "react-icons/fi";
import { RiDeleteBin6Line } from "react-icons/ri";
import { useDispatch } from "react-redux";
import { useUserMaster } from "../../../store/user/reducer";
import ArticleMasterEditDrawer from "../../drawer/ArticleMasterEditDrawer";
import UserEditDrawer from "../../drawer/UserEditDrawer";
import UserDeleteModal from "../../modals/UserDeleteModal";

interface Props {
  query: string;
}

const UserMasterTable: React.FC<Props> = ({ query }) => {
  const dispatch = useDispatch();
  const { masterUser, busy } = useUserMaster();

  const searchColumns = useMemo(() => ["name", "email"], []);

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
      masterUser.filter(search).map((value: any, index: number) => ({
        _id: value._id,
        key: index + 1,
        Index: index + 1,
        name: value.name,
        email: value.email,
        profileImage: value.profileImage
          ? `${process.env.REACT_APP_IMAGE_URL}/${value.profileImage.url}`
          : "/logo512.png",
        createdAt: moment(value.createdAt).format("LLLL"),
        value: value,
      }))
    );
    setLoading(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [masterUser, query]);

  const columns = [
    {
      title: "SR N0.",
      dataIndex: "Index",
      width: 80,
    },
    {
      title: "IMAGE",
      dataIndex: "profileImage",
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
      title: "NAME",
      dataIndex: "name",
    },
    {
      title: "EMAIL",
      dataIndex: "email",
    },
    {
      title: "CREATED AT",
      dataIndex: "createdAt",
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
        {loading ? (
          <Spin size="large" />
        ) : (
          <Table
            columns={columns}
            dataSource={data}
            loading={busy && masterUser.length === 0 ? true : false}
            scroll={{ y: "calc(68vh - 4em)", x: true }}
          />
        )}
      </div>

      {isDeleteOpen && targetData && (
        <UserDeleteModal
          user={targetData}
          isOpen={isDeleteOpen}
          onClose={onDeleteClose}
        />
      )}
      {isViewOpen && (
        <UserEditDrawer
          isOpen={isViewOpen}
          onClose={onViewClose}
          user={targetData}
        />
      )}
    </>
  );
};

export default UserMasterTable;
