import React, { forwardRef, useImperativeHandle, useState } from "react"
import { View, Text } from "react-native"
import StepIndicator from 'react-native-step-indicator';
import { colors } from "../../constants";

const Steps = forwardRef((props, ref) => {

    const [currentPosition, setCurrentPosition] = useState(0)
    const customStyles = {
        stepIndicatorSize: 25,
        currentStepIndicatorSize: 30,
        separatorStrokeWidth: 2,
        currentStepStrokeWidth: 3,
        stepStrokeCurrentColor: '#fe7013',
        stepStrokeWidth: 3,
        stepStrokeFinishedColor: '#fe7013',
        stepStrokeUnFinishedColor: colors.yellow,
        separatorFinishedColor: colors.yellow,
        separatorUnFinishedColor: '#aaaaaa',
        stepIndicatorFinishedColor:"white",
        stepIndicatorUnFinishedColor: '#ffffff',
        stepIndicatorCurrentColor: '#ffffff',
        stepIndicatorLabelFontSize: 13,
        currentStepIndicatorLabelFontSize: 13,
        stepIndicatorLabelCurrentColor: colors.yellow,
        stepIndicatorLabelFinishedColor: colors.yellow,
        stepIndicatorLabelUnFinishedColor: colors.yellow,
        labelColor: colors.yellow,
        labelSize: 13,
        currentStepLabelColor: colors.yellow
    }

    useImperativeHandle(ref, () => ({
        changeScreen(pos) {
            setCurrentPosition(pos)
        }
    }))

    return (
        <StepIndicator
            customStyles={customStyles}
            currentPosition={currentPosition}
            labels={props.labels}
            stepCount={props.steps}
        />
    )
})

export default Steps