import { Flex, useDisclosure } from "@chakra-ui/react";
import { Spin, Table } from "antd";
import { get } from "lodash";
import moment from "moment";
import { useEffect, useMemo, useState } from "react";
import { FiEdit } from "react-icons/fi";
import { RiDeleteBin6Line } from "react-icons/ri";
import { useDispatch } from "react-redux";
import { useScreenMaster } from "../../../store/screen/reducer";
import Editpopup from "../../modals/Editpopup";
import Popup from "../../modals/Popup";
import ScreenDeleteModal from "../../modals/ScreenDeleteModal";

interface Props {
  query: string;
}

const ScreenMasterTable: React.FC<Props> = ({ query }) => {
  // const dispatch = useDispatch();
  const { masterScreen, busy } = useScreenMaster();
  const [modelOpen, setModelOpen] = useState(false);
  const [editmodelOpen, seteditmodelOpen] = useState(false);

  const searchColumns = useMemo(() => ["name", "date", "userId.email"], []);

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
      masterScreen.filter(search).map((value: any, index: number) => ({
        _id: value._id,
        key: index + 1,
        Index: index + 1,
        name: value.name,
        email: value.userId.email ? value.userId.email : "-",
        date: moment(value.date).format("LLLL"),
        visit: value.first_visit ? "First Visit" : "Follow-Up",
        value: value,
      }))
    );
    setLoading(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [masterScreen, query]);

  const columns = [
    {
      title: "SR N0.",
      dataIndex: "Index",
      width: 80,
    },
    {
      title: "NAME",
      dataIndex: "name",
    },
    {
      title: "APPOINMENT DATE",
      dataIndex: "date",
    },
    {
      title: "EMAIL",
      dataIndex: "email",
    },
    {
      title: "VISIT",
      dataIndex: "visit",
    },
    {
      title: "ACTION",
      dataIndex: "value",
      render: (value: any) => (
        <Flex alignItems={"center"}>
          <button
            className="editbtn"
            style={{ marginRight: "10px" }}
            onClick={() => {
              seteditmodelOpen(true);
              setTargetData(value);
            }}
          >
            <FiEdit className="icon" />
          </button>
          <button
            className="seeDet"
            onClick={() => {
              // updates(value);
              setModelOpen(true);
              setTargetData(value);
            }}
          >
            See Details
            {/* <FiEdit className="icon" /> */}
          </button>
          <button
            className="deletebtn"
            onClick={() => {
              deletes(value);
            }}
          >
            <RiDeleteBin6Line className="icon" />
          </button>
        </Flex>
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
            loading={busy && masterScreen.length === 0 ? true : false}
            scroll={{ y: "calc(68vh - 4em)", x: true }}
          />
        )}
      </div>

      {isDeleteOpen && targetData && (
        <ScreenDeleteModal
          screen={targetData}
          isOpen={isDeleteOpen}
          onClose={onDeleteClose}
        />
      )}
      {modelOpen && targetData && (
        <Popup
          data={targetData}
          setModelOpen={setModelOpen}
          modelOpen={modelOpen}
        />
      )}
      {editmodelOpen && targetData && (
        <Editpopup
          data={targetData}
          seteditmodelOpen={seteditmodelOpen}
          editmodelOpen={editmodelOpen}
        />
      )}
    </>
  );
};

export default ScreenMasterTable;
