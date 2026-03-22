import { useDisclosure } from "@chakra-ui/react";
import { Spin, Table } from "antd";
import { get } from "lodash";
import moment from "moment";
import { useEffect, useMemo, useState } from "react";
import { FiEdit } from "react-icons/fi";
import { RiDeleteBin6Line } from "react-icons/ri";
import { useDispatch } from "react-redux";
import { useAddressMaster } from "../../../store/address/reducer";
import AddressMasterEditDrawer from "../../drawer/AddressMasterEditDrawer";
import AddressDelete from "../../modals/AddressDeleteModal";

interface Props {
  query: string;
}

const AddressMasterTable: React.FC<Props> = ({ query }) => {
  const dispatch = useDispatch();
  const { masterAddress, busy } = useAddressMaster();

  //   console.log(masterContribution);

  const searchColumns = useMemo(() => ["title", "price"], []);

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
      masterAddress.filter(search).map((value: any, index: number) => ({
        _id: value._id,
        key: index + 1,
        Index: index + 1,
        dateTime: moment(value.dateTime).format("LLLL"),
        address: value.address,
        createdAt: moment(value.createdAt).format("LLLL"),
        value: value,
      }))
    );
    setLoading(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [masterAddress, query]);

  const columns = [
    {
      title: "SR N0.",
      dataIndex: "Index",
      width: 80,
    },
    {
      title: "Address",
      dataIndex: "address",
    },
    {
      title: "Date Time",
      dataIndex: "dateTime",
    },
    // {
    //   title: "CREATED AT",
    //   dataIndex: "createdAt",
    // },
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
            loading={busy && masterAddress.length === 0 ? true : false}
            scroll={{ y: "calc(68vh - 4em)", x: true }}
          />
        )}
      </div>

      {isDeleteOpen && targetData && (
        <AddressDelete
          address={targetData}
          isOpen={isDeleteOpen}
          onClose={onDeleteClose}
        />
      )}
      {isViewOpen && (
        <AddressMasterEditDrawer
          isOpen={isViewOpen}
          onClose={onViewClose}
          address={targetData}
        />
      )}
    </>
  );
};

export default AddressMasterTable;
