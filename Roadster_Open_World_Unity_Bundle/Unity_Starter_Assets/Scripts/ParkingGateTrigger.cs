using UnityEngine;

public class ParkingGateTrigger : MonoBehaviour
{
    public Transform gateArm;
    public float openAngle = -78f;
    public float speed = 5f;
    private int carsInside = 0;

    void OnTriggerEnter(Collider other)
    {
        if (other.CompareTag("Player") || other.CompareTag("Traffic")) carsInside++;
    }

    void OnTriggerExit(Collider other)
    {
        if (other.CompareTag("Player") || other.CompareTag("Traffic")) carsInside = Mathf.Max(0, carsInside - 1);
    }

    void Update()
    {
        if (!gateArm) return;
        float targetX = carsInside > 0 ? openAngle : 0f;
        Quaternion targetRot = Quaternion.Euler(targetX, 0f, 0f);
        gateArm.localRotation = Quaternion.Slerp(gateArm.localRotation, targetRot, Time.deltaTime * speed);
    }
}
