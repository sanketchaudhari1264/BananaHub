import React, { useState } from "react";
import { Modal, InputNumber, Button, message } from "antd";
import axios from "axios";

/**
 * Admin Rate Manager - Allows setting the rate multiplier for a specific market.
 * Usage: <RateManager marketId={123} />
 */
const RateManager = ({ marketId }) => {
  const [rate, setRate] = useState(1);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);

  const showModal = () => {
    setModalVisible(true);
  };

  const handleOk = async () => {
    if (!marketId || rate <= 0) return;
    setLoading(true);
    try {
      const response = await axios.put(
        `/api/market/${marketId}/rate`,
        { rate }
      );
      if (response.data.success) {
        message.success("Rate updated successfully");
        setModalVisible(false);
      } else {
        message.error(response.data.message || "Failed to update rate");
      }
    } catch (err) {
      console.error(err);
      message.error("Error updating rate");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setModalVisible(false);
  };

  return (
    <>
      <Button type="primary" onClick={showModal} style={{ background: "#164b25" }}>
        Edit Rate
      </Button>
      <Modal
        title="Edit Market Rate"
        visible={modalVisible}
        onCancel={handleCancel}
        onOk={handleOk}
        okText="Save"
        cancelText="Cancel"
      >
        <div style={{ marginBottom: 12 }}>
          <label style={{ display: "block", marginBottom: 8, fontSize: 12, fontWeight: 700 }}>
            Rate Multiplier
          </label>
          <InputNumber
            style={{ width: "100%" }}
            min={0.01}
            step={0.01}
            defaultValue={1}
            placeholder="Enter rate multiplier (e.g. 1.15)"
            onChange={(value) => setRate(parseFloat(value) || 1)}
          />
        </div>
        <div>
          <small style={{ color: "#718076" }}>
            This rate will be applied to all prices shown on the public site.
          </small>
        </div>
      </Modal>
    </>
  );
};

export default RateManager;