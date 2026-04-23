import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: 0,
    },
    fieldContainer: {
        width: '100%',
        alignItems: 'center',
        marginBottom: 10,
    },
    label: {
        alignSelf: 'flex-start',
        marginLeft: 20,
        marginBottom: 4,
        fontSize: 16,
        fontWeight: '500',
    },
    input: {
        borderColor: '#ccc',
        borderWidth: 1,
        width: '80%',
        maxWidth: 350,
        paddingLeft: 15,
        paddingVertical: 10,
        margin: 10,
        textAlign: 'left',
        borderRadius: 8,
    },
    Text: {
        textAlign: 'left',
        width: 350,
        paddingLeft: 15,
    }

});

export default styles;